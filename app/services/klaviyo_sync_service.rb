require 'httparty'

class KlaviyoSyncService
  include HTTParty
  base_uri 'https://a.klaviyo.com/api'

  def initialize
    @api_key = ENV['KLAVIYO_API_KEY']
    puts "Klaviyo API Key: #{@api_key.inspect}"
    @headers = {
      'Authorization' => "Bearer #{@api_key}",
      'Accept' => 'application/json',
      'revision' => '2023-07-15'
    }
  end

  def call
    fetch_profiles.each do |profile_data|
      next unless profile_data['email'] # skip anonymous profiles

      Profile.find_or_initialize_by(klaviyo_id: profile_data['id']).tap do |profile|
        profile.email       = profile_data['email']
        profile.first_name  = profile_data.dig('attributes', 'first_name')
        profile.last_name   = profile_data.dig('attributes', 'last_name')
        profile.engagement  ||= nil
        profile.save!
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
