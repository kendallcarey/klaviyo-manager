require 'rails_helper'

RSpec.describe 'Profiles API', type: :request do
  before do
    Profile.update_all(engagement: nil)
  end
  let!(:profiles) { create_list(:profile, 3) }

  describe 'GET /profiles' do
    it 'returns all profiles' do
      get '/profiles'
      expect(response).to have_http_status(:ok)
      expect(JSON.parse(response.body).size).to eq(3)
    end
  end

  describe 'POST /profiles/tag' do
    it 'updates engagement for selected profiles' do
      ids = profiles.map(&:id)
      post '/profiles/tag', params: { profile_ids: ids, engagement: 'very high' }

      expect(response).to have_http_status(:ok)
      expect(Profile.where(engagement: 'very high').count).to eq(3)
    end
  end

  it 'gracefully handles non-existent profile IDs' do
    nonexistent_id = Profile.maximum(:id).to_i + 1000
    post '/profiles/tag', params: { profile_ids: [nonexistent_id], engagement: 'medium' }

    expect(response).to have_http_status(:not_found)
    expect(Profile.where(engagement: 'medium')).to be_empty
  end

  it 'does not update if engagement is missing' do
    post '/profiles/tag', params: { profile_ids: profiles.map(&:id) }

    expect(response).to have_http_status(:unprocessable_entity)
  end

end
