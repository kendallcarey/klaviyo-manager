# app/services/klaviyo_update_service.rb
class KlaviyoUpdateService
  include HTTParty
  base_uri 'https://a.klaviyo.com/api'

  def initialize(profile)
    @profile = profile
    @api_key = ENV['KLAVIYO_API_KEY']
    @headers = {
      'Authorization' => "Klaviyo-API-Key #{@api_key}",
      'Accept' => 'application/json',
      'Content-Type' => 'application/json',
      'revision' => '2024-10-15'
    }
  end

  def call
    return if @profile.klaviyo_id.blank?

    response = self.class.patch(
      "/profiles/#{@profile.klaviyo_id}/",
      headers: @headers,
      body: {
        data: {
          type: 'profile',
          id: @profile.klaviyo_id,
          attributes: {
            properties: {
              engagement: @profile.engagement
            }
          }
        }
      }.to_json
    )

    puts "Klaviyo update response: #{response.code} - #{response.body}"
  end
end
