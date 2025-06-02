puts "🌱 Seeding profiles..."

10.times do |i|
  Profile.create!(
    email: "user#{i + 1}@example.com",
    first_name: Faker::Name.first_name,
    last_name: Faker::Name.last_name,
    engagement: [nil, "very low", "low", "medium", "high", "very high"].sample,
    klaviyo_id: SecureRandom.uuid
  )
end

puts "✅ Done seeding!"
