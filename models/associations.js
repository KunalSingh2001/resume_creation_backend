const Category = require('./Category');
const Template = require('./Template');

Category.hasMany(Template, { foreignKey: 'category_id' });
Template.belongsTo(Category, { foreignKey: 'category_id' });

module.exports = { Category, Template };
