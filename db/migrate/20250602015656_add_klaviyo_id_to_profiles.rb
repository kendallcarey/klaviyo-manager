class AddKlaviyoIdToProfiles < ActiveRecord::Migration[8.0]
  def change
    add_column :profiles, :klaviyo_id, :string
    add_index :profiles, :klaviyo_id
  end
end
