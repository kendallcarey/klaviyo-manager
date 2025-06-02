RSpec.describe Profile, type: :model do
  it 'is valid with valid attributes' do
    profile = build(:profile)
    expect(profile).to be_valid
  end

  it 'is invalid without an email' do
    profile = build(:profile, email: nil)
    expect(profile).not_to be_valid
  end
end
