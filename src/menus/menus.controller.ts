import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { MenusService } from './menus.service.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import {
  CreateMenuSchema,
  UpdateMenuSchema,
  QueryMenusSchema,
  SearchMenusSchema,
  MenuIdSchema,
} from '../schemas/menus.schemas.js';
import type {
  CreateMenuDto,
  UpdateMenuDto,
  QueryMenusDto,
  SearchMenusDto,
  MenuIdDto,
} from '../schemas/menus.schemas.js';

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryMenusSchema))
    query: QueryMenusDto,
  ) {
    const { shop, maxPrice, page, limit } = query;
    return this.menusService.findAll(shop, maxPrice, page, limit);
  }

  @Get('search')
  async search(
    @Query(new ZodValidationPipe(SearchMenusSchema))
    query: SearchMenusDto,
  ) {
    return { data: await this.menusService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param(new ZodValidationPipe(MenuIdSchema)) { id }: MenuIdDto) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(CreateMenuSchema))
    dto: CreateMenuDto,
  ) {
    return this.menusService.create(dto);
  }

  @Patch(':id')
  update(
    @Param(new ZodValidationPipe(MenuIdSchema)) { id }: MenuIdDto,
    @Body(new ZodValidationPipe(UpdateMenuSchema))
    dto: UpdateMenuDto,
  ) {
    return this.menusService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param(new ZodValidationPipe(MenuIdSchema)) { id }: MenuIdDto) {
    return this.menusService.remove(id);
  }
}