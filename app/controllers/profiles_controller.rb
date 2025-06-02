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

    if profiles.empty?
      return render json: { error: 'No matching profiles found' }, status: :not_found
    end

    profiles.each do |profile|
      profile.update(engagement: engagement)

      KlaviyoUpdateService.new(profile).call
    end

    head :ok
  end
end
