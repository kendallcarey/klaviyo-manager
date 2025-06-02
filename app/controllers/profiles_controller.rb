class ProfilesController < ApplicationController
  def index
    profiles = Profile.all
    render json: profiles
  end

  def tag
    ids = params[:profile_ids]
    engagement = params[:engagement]
    return render json: { error: 'Missing engagement' }, status: :unprocessable_entity if engagement.blank?

    profiles = Profile.where(id: ids)

    profiles.each do |profile|
      profile.update(engagement: engagement)

      KlaviyoUpdateService.new(profile).call
    end

    head :ok
  end
end
