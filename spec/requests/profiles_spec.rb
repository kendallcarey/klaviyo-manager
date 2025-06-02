require 'rails_helper'

RSpec.describe 'Profiles API', type: :request do
  before do
    Profile.delete_all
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
    
    expect {
      post '/profiles/tag', params: { profile_ids: [nonexistent_id], engagement: 'medium' }
    }.not_to change { Profile.where(engagement: 'medium').count }

    expect(response).to have_http_status(:not_found)
  end

  it 'does not update if engagement is missing' do
    post '/profiles/tag', params: { profile_ids: profiles.map(&:id) }

    expect(response).to have_http_status(:unprocessable_entity)
  end
end
