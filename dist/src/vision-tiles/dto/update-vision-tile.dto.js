"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateVisionTileDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_vision_tile_dto_1 = require("./create-vision-tile.dto");
class UpdateVisionTileDto extends (0, mapped_types_1.PartialType)(create_vision_tile_dto_1.CreateVisionTileDto) {
}
exports.UpdateVisionTileDto = UpdateVisionTileDto;
//# sourceMappingURL=update-vision-tile.dto.js.map