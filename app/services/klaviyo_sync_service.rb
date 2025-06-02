require 'httparty'

class KlaviyoSyncService
  include HTTParty
  base_uri 'https://a.klaviyo.com/api'

  def initialize
    @api_key = ENV['KLAVIYO_API_KEY']
    puts "Klaviyo API Key: #{@api_key.inspect}"
    @headers = {
      'Authorization' => "Klaviyo-API-Key #{@api_key}",
      'Accept' => 'application/json',
      'revision' => '2024-10-15'
    }
  end

  def call
    fetch_profiles.each do |profile_data|
      attributes = profile_data['attributes']
      next unless attributes['email']

      Profile.find_or_initialize_by(klaviyo_id: profile_data['id']).tap do |profile|
        profile.email       = attributes['email']
        profile.first_name  = attributes['first_name']
        profile.last_name   = attributes['last_name']
        profile.engagement ||= nil

        if profile.save
          puts "Saved #{profile.email}"
        else
          puts "Failed to save: #{profile.errors.full_messages.join(', ')}"
        end
      end
    end
  end

  private

  def fetch_profiles
    results = []
    next_url = "/profiles/"

    while next_url
      response = self.class.get(next_url, headers: @headers, query: { page_size: 100 })
      raise "Klaviyo API error: #{response.code}" unless response.success?

      data = response.parsed_response['data']
      results.concat(data)

      next_url = response.parsed_response.dig('links', 'next')
    end

    results
  end
end
