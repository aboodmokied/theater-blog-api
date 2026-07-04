"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeaturedStoriesModule = void 0;
const common_1 = require("@nestjs/common");
const featured_stories_service_1 = require("./featured-stories.service");
const featured_stories_controller_1 = require("./featured-stories.controller");
let FeaturedStoriesModule = class FeaturedStoriesModule {
};
exports.FeaturedStoriesModule = FeaturedStoriesModule;
exports.FeaturedStoriesModule = FeaturedStoriesModule = __decorate([
    (0, common_1.Module)({
        controllers: [featured_stories_controller_1.FeaturedStoriesController],
        providers: [featured_stories_service_1.FeaturedStoriesService],
    })
], FeaturedStoriesModule);
//# sourceMappingURL=featured-stories.module.js.map