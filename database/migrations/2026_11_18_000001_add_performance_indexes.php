<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        $ensureIndex = function (string $tableName, string|array $columns, string $indexName): void {
            if (! Schema::hasTable($tableName)) {
                return;
            }

            $columnList = (array) $columns;
            foreach ($columnList as $column) {
                if (! Schema::hasColumn($tableName, $column)) {
                    return;
                }
            }

            if (Schema::hasIndex($tableName, $indexName)) {
                return;
            }

            Schema::table($tableName, function (Blueprint $table) use ($columnList, $indexName) {
                $table->index($columnList, $indexName);
            });
        };

        $ensureIndex('assets', 'deleted_at', 'assets_deleted_at_idx');
        $ensureIndex('assets', 'category_id', 'assets_category_id_idx');
        $ensureIndex('assets', 'department_id', 'assets_department_id_idx');
        $ensureIndex('assets', 'section_id', 'assets_section_id_idx');
        $ensureIndex('assets', 'vendor_id', 'assets_vendor_id_idx');
        $ensureIndex('assets', 'asset_template_id', 'assets_asset_template_id_idx');
        $ensureIndex('assets', 'asset_condition', 'assets_condition_idx');
        $ensureIndex('assets', 'needs_tag_reprint', 'assets_needs_tag_reprint_idx');
        $ensureIndex('assets', 'location', 'assets_location_idx');
        $ensureIndex('assets', 'section', 'assets_section_idx');
        $ensureIndex('assets', 'asset_name', 'assets_asset_name_idx');

        $ensureIndex('asset_number_histories', 'asset_id', 'anh_asset_id_idx');
        $ensureIndex('asset_number_histories', 'old_no', 'anh_old_no_idx');
        $ensureIndex('asset_number_histories', 'new_no', 'anh_new_no_idx');

        $ensureIndex('sections', ['department_id', 'name'], 'sections_department_name_idx');
    }

    public function down(): void
    {
        // Additive-only indexes for desktop update safety
    }
};
