"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateVisionFeatureDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_vision_feature_dto_1 = require("./create-vision-feature.dto");
class UpdateVisionFeatureDto extends (0, mapped_types_1.PartialType)(create_vision_feature_dto_1.CreateVisionFeatureDto) {
}
exports.UpdateVisionFeatureDto = UpdateVisionFeatureDto;
//# sourceMappingURL=update-vision-feature.dto.js.map