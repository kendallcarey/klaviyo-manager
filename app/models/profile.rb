class Profile < ApplicationRecord
  validates :email, presence: true
end
