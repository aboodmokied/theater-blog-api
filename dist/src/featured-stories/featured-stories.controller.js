"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeaturedStoriesController = void 0;
const common_1 = require("@nestjs/common");
const featured_stories_service_1 = require("./featured-stories.service");
const create_featured_story_dto_1 = require("./dto/create-featured-story.dto");
const update_featured_story_dto_1 = require("./dto/update-featured-story.dto");
let FeaturedStoriesController = class FeaturedStoriesController {
    constructor(featuredStoriesService) {
        this.featuredStoriesService = featuredStoriesService;
    }
    create(createFeaturedStoryDto) {
        return this.featuredStoriesService.create(createFeaturedStoryDto);
    }
    findAll() {
        return this.featuredStoriesService.findAll();
    }
    findOne(id) {
        return this.featuredStoriesService.findOne(id);
    }
    update(id, updateFeaturedStoryDto) {
        return this.featuredStoriesService.update(id, updateFeaturedStoryDto);
    }
    remove(id) {
        return this.featuredStoriesService.remove(id);
    }
};
exports.FeaturedStoriesController = FeaturedStoriesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_featured_story_dto_1.CreateFeaturedStoryDto]),
    __metadata("design:returntype", void 0)
], FeaturedStoriesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FeaturedStoriesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FeaturedStoriesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_featured_story_dto_1.UpdateFeaturedStoryDto]),
    __metadata("design:returntype", void 0)
], FeaturedStoriesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FeaturedStoriesController.prototype, "remove", null);
exports.FeaturedStoriesController = FeaturedStoriesController = __decorate([
    (0, common_1.Controller)('featured-stories'),
    __metadata("design:paramtypes", [featured_stories_service_1.FeaturedStoriesService])
], FeaturedStoriesController);
//# sourceMappingURL=featured-stories.controller.js.map