require 'rails_helper'

RSpec.describe KlaviyoSyncService do
  let(:api_key) { 'test_klaviyo_key' }

  before do
    stub_const('ENV', ENV.to_hash.merge('KLAVIYO_API_KEY' => api_key))
  end

  it 'saves profiles returned from the API' do
    stub_request(:get, "https://a.klaviyo.com/api/profiles/?page_size=100")
      .with(headers: {
        'Authorization' => "Klaviyo-API-Key #{api_key}",
        'Accept' => 'application/json',
        'revision' => '2024-10-15'
      })
      .to_return(
        status: 200,
        body: {
          data: [
            {
              id: "abc123",
              type: "profile",
              attributes: {
                email: "test@example.com",
                first_name: "Testy",
                last_name: "McTest"
              }
            }
          ],
          links: { next: nil }
        }.to_json,
        headers: { 'Content-Type' => 'application/json' }
      )

    expect {
      described_class.new.call
    }.to change(Profile, :count).by(1)

    profile = Profile.last
    expect(profile.email).to eq("test@example.com")
    expect(profile.first_name).to eq("Testy")
    expect(profile.last_name).to eq("McTest")
  end

  it 'skips profiles with no email' do
    stub_request(:get, "https://a.klaviyo.com/api/profiles/?page_size=100")
      .to_return(
        status: 200,
        body: {
          data: [
            {
              id: "no-email-id",
              type: "profile",
              attributes: {
                email: nil,
                first_name: "Anonymous",
                last_name: "Ghost"
              }
            }
          ],
          links: { next: nil }
        }.to_json,
        headers: { 'Content-Type' => 'application/json' }
      )

    expect {
      described_class.new.call
    }.not_to change(Profile, :count)
  end
end
