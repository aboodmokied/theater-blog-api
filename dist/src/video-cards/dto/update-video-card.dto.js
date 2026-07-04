"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateVideoCardDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_video_card_dto_1 = require("./create-video-card.dto");
class UpdateVideoCardDto extends (0, mapped_types_1.PartialType)(create_video_card_dto_1.CreateVideoCardDto) {
}
exports.UpdateVideoCardDto = UpdateVideoCardDto;
//# sourceMappingURL=update-video-card.dto.js.map