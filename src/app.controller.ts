import { Controller, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('slugify')
  slugify(@Body('text') text: string): { slug: string } {
    const slug = this.appService.slugify(text);
    return { slug };
  }
}
