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
exports.VideoCardsController = void 0;
const common_1 = require("@nestjs/common");
const video_cards_service_1 = require("./video-cards.service");
const create_video_card_dto_1 = require("./dto/create-video-card.dto");
const update_video_card_dto_1 = require("./dto/update-video-card.dto");
let VideoCardsController = class VideoCardsController {
    constructor(videoCardsService) {
        this.videoCardsService = videoCardsService;
    }
    create(createVideoCardDto) {
        return this.videoCardsService.create(createVideoCardDto);
    }
    findAll() {
        return this.videoCardsService.findAll();
    }
    findOne(id) {
        return this.videoCardsService.findOne(id);
    }
    update(id, updateVideoCardDto) {
        return this.videoCardsService.update(id, updateVideoCardDto);
    }
    remove(id) {
        return this.videoCardsService.remove(id);
    }
};
exports.VideoCardsController = VideoCardsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_video_card_dto_1.CreateVideoCardDto]),
    __metadata("design:returntype", void 0)
], VideoCardsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VideoCardsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], VideoCardsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_video_card_dto_1.UpdateVideoCardDto]),
    __metadata("design:returntype", void 0)
], VideoCardsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], VideoCardsController.prototype, "remove", null);
exports.VideoCardsController = VideoCardsController = __decorate([
    (0, common_1.Controller)('video-cards'),
    __metadata("design:paramtypes", [video_cards_service_1.VideoCardsService])
], VideoCardsController);
//# sourceMappingURL=video-cards.controller.js.map