FactoryBot.define do
  factory :profile do
    email { Faker::Internet.unique.email }
    first_name { Faker::Name.first_name }
    last_name { Faker::Name.last_name }
    engagement { ['very high', 'medium', 'low', nil].sample }
  end
end
