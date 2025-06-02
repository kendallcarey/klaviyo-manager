namespace :klaviyo do
  desc "Fetch profiles from Klaviyo"
  task sync: :environment do
    KlaviyoSyncService.new.call
    puts "✅ Synced Klaviyo profiles"
  end
end