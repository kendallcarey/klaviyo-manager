require 'rails_helper'

RSpec.describe ProfilesController, type: :controller do
  describe 'GET #index' do
    let!(:profiles) { create_list(:profile, 2) }

    it 'returns a 200 and the profiles as JSON' do
      get :index
      expect(response).to have_http_status(:ok)

      json = JSON.parse(response.body)
      expect(json.size).to eq(2)
      expect(json.first).to have_key('email')
    end
  end

  describe 'POST #tag' do
    let!(:profiles) { create_list(:profile, 3) }

    context 'with valid params' do
      it 'updates engagement for selected profiles' do
        post :tag, params: { profile_ids: profiles.map(&:id), engagement: 'high' }

        expect(response).to have_http_status(:ok)
        expect(Profile.where(engagement: 'high').count).to eq(3)
      end
    end

    context 'with missing engagement' do
      it 'returns 422' do
        post :tag, params: { profile_ids: profiles.map(&:id) }
        expect(response).to have_http_status(:unprocessable_entity)
      end
    end
  end
end
