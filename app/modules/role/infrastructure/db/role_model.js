import { mapperColumns } from './../../../../shared/utils/mapper_columns.js';
import { ROLE_COLUMNS } from './role_columns.js';
import { sequelize } from './../../../../config/database.js';

const mappedColumns = mapperColumns(ROLE_COLUMNS);

export const RoleModel = sequelize.define('Role', mappedColumns, {
    tableName: 'roles',
    timestamps: false
});