class AddConstraintsAndIndexes < ActiveRecord::Migration[8.1]
  def change
    change_column_null :categories, :name, false
    add_index :categories, :name, unique: true

    change_column_null :products, :name, false
    change_column_null :products, :price, false
    
    remove_foreign_key :products, :categories
    add_foreign_key :products, :categories, on_delete: :cascade
  end
end