import { Category } from "./Category.js";
import { Article } from "./Article.js";
import { Lesson } from "./Lesson.js";
import { Rule } from "./Rule.js";
import { History } from "./History.js";

Category.hasMany(Article, { foreignKey: "category_id" });
Article.belongsTo(Category, { foreignKey: "category_id" });

export { Category, Article, Lesson, Rule, History };
