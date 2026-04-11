import { Controller, Post, Body } from '@nestjs/common';

@Controller()
export class AppController {
  @Post('slugify')
  slugify(@Body('text') text: string): { slug: string } {
    return { slug: 'placeholder' };
  }
}
