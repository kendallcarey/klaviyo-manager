class ProfilesController < ApplicationController
  def index
    profiles = Profile.all
    render json: profiles
  end

  def tag
    ids = params[:profile_ids]
    engagement = params[:engagement]
    return render json: { error: 'Missing engagement' }, status: :unprocessable_entity if engagement.blank?

    Profile.where(id: ids).update_all(engagement: engagement)
    # TODO: Update Klaviyo once the API key is fixed

    head :ok
  end
end
