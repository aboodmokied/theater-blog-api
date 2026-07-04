"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateFeaturedStoryDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_featured_story_dto_1 = require("./create-featured-story.dto");
class UpdateFeaturedStoryDto extends (0, mapped_types_1.PartialType)(create_featured_story_dto_1.CreateFeaturedStoryDto) {
}
exports.UpdateFeaturedStoryDto = UpdateFeaturedStoryDto;
//# sourceMappingURL=update-featured-story.dto.js.map