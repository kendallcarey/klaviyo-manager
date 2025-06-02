namespace :klaviyo do
  desc "Fetch profiles from Klaviyo"
  task sync: :environment do
    begin
      KlaviyoSyncService.new.call
      puts "Synced Klaviyo profiles"
    rescue StandardError => e
      puts "Sync failed: #{e.class} - #{e.message}"
      # puts e.backtrace.first(5).join("\n")
    end
  end
end

namespace :klaviyo do
  desc "Verify engagement tag for a single profile by email"
  task :verify, [:email] => :environment do |t, args|
    require 'httparty'

    if args[:email].blank?
      puts "Please provide an email address like this: rails klaviyo:verify['someone@example.com']"
      return
    end

    profile = Profile.find_by(email: args[:email])

    unless profile
      puts "No local profile found with email: #{args[:email]}"
      return
    end

    key = ENV['KLAVIYO_API_KEY']
    headers = {
      'Authorization' => "Klaviyo-API-Key #{key}",
      'Accept' => 'application/json',
      'revision' => '2024-10-15'
    }

    puts "📬 Fetching Klaviyo profile for: #{profile.email}"

    response = HTTParty.get(
      "https://a.klaviyo.com/api/profiles/#{profile.klaviyo_id}/",
      headers: headers
    )

    if response.code == 200
      remote_value = response.parsed_response.dig('data', 'attributes', 'properties', 'engagement')
      puts "Klaviyo engagement: #{remote_value.inspect}"
      puts "Local DB engagement: #{profile.engagement.inspect}"
    else
      puts "Failed to fetch from Klaviyo (status: #{response.code})"
    end
  end
end

