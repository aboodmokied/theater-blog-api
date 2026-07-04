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
exports.VisionFeaturesController = void 0;
const common_1 = require("@nestjs/common");
const vision_features_service_1 = require("./vision-features.service");
const create_vision_feature_dto_1 = require("./dto/create-vision-feature.dto");
const update_vision_feature_dto_1 = require("./dto/update-vision-feature.dto");
let VisionFeaturesController = class VisionFeaturesController {
    constructor(visionFeaturesService) {
        this.visionFeaturesService = visionFeaturesService;
    }
    create(createVisionFeatureDto) {
        return this.visionFeaturesService.create(createVisionFeatureDto);
    }
    findAll() {
        return this.visionFeaturesService.findAll();
    }
    findOne(id) {
        return this.visionFeaturesService.findOne(id);
    }
    update(id, updateVisionFeatureDto) {
        return this.visionFeaturesService.update(id, updateVisionFeatureDto);
    }
    remove(id) {
        return this.visionFeaturesService.remove(id);
    }
};
exports.VisionFeaturesController = VisionFeaturesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_vision_feature_dto_1.CreateVisionFeatureDto]),
    __metadata("design:returntype", void 0)
], VisionFeaturesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VisionFeaturesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], VisionFeaturesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_vision_feature_dto_1.UpdateVisionFeatureDto]),
    __metadata("design:returntype", void 0)
], VisionFeaturesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], VisionFeaturesController.prototype, "remove", null);
exports.VisionFeaturesController = VisionFeaturesController = __decorate([
    (0, common_1.Controller)('vision-features'),
    __metadata("design:paramtypes", [vision_features_service_1.VisionFeaturesService])
], VisionFeaturesController);
//# sourceMappingURL=vision-features.controller.js.map