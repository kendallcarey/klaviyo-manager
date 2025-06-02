require 'rails_helper'

RSpec.describe KlaviyoUpdateService do
  let(:profile) do
    Profile.new(
      klaviyo_id: 'test_123',
      email: 'test@example.com',
      first_name: 'Test',
      last_name: 'User',
      engagement: 'high'
    )
  end

  let(:api_key) { 'fake_klaviyo_key' }

  before do
    stub_const('ENV', ENV.to_hash.merge('KLAVIYO_API_KEY' => api_key))
  end

  it 'sends a PATCH request to Klaviyo with the correct payload' do
    stub = stub_request(:patch, "https://a.klaviyo.com/api/profiles/test_123/")
             .with(
               headers: {
                 'Authorization' => "Klaviyo-API-Key #{api_key}",
                 'Accept' => 'application/json',
                 'Content-Type' => 'application/json',
                 'revision' => '2024-10-15'
               },
               body: {
                 data: {
                   type: 'profile',
                   id: 'test_123',
                   attributes: {
                     properties: {
                       engagement: 'high'
                     }
                   }
                 }
               }.to_json
             )
             .to_return(status: 200, body: '', headers: {})

    described_class.new(profile).call

    expect(stub).to have_been_requested
  end

  it 'does nothing if klaviyo_id is blank' do
    profile.klaviyo_id = nil

    expect(HTTParty).not_to receive(:patch)
    described_class.new(profile).call
  end
end
