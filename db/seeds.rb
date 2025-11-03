# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).

Account.destroy_all
puts "🌱 Starting seed process..."

# Create or find an account
account = Account.first_or_create!
puts "✅ Account created/found (ID: #{account.id})"

# Generate Maglev site if it doesn't exist
if account.maglev_site.present?
  puts "ℹ️  Maglev site already exists for this account"
  site = account.maglev_site
else
  puts "🏗️  Generating Maglev site..."
  site = account.generate_maglev_site(theme: 'healthcare')

  if site&.valid?
    puts "✅ Maglev site created successfully!"
    puts "   - Site ID: #{site.id}"
    puts "   - Site Handle: #{site.handle}"
    puts "   - Theme: #{site.theme_id}"
  else
    puts "❌ Failed to create Maglev site"
    puts "   Errors: #{site&.errors&.full_messages&.join(', ')}" if site
    exit 1
  end
end

# Generate the editor URL
host = ENV.fetch('HOST', 'localhost:3000')
locale = 'en'

# Using Rails URL helpers
include Rails.application.routes.url_helpers
include Maglev::Pro::Engine.routes.url_helpers

editor_url = base_editor_url(
  site_handle: site.handle,
  host: host,
  locale: locale
)

puts "\n" + "="*80
puts "🎉 SEED COMPLETED SUCCESSFULLY!"
puts "="*80
puts "\n📝 Account Details:"
puts "   - Account ID: #{account.id}"
puts "\n🌐 Maglev Site Details:"
puts "   - Site ID: #{site.id}"
puts "   - Site Name: #{site.name}"
puts "   - Site Handle: #{site.handle}"
puts "   - Theme: #{site.theme_id}"
# puts "   - Locales: #{site.locales.map { |l| l['label'] }.join(', ')}"
puts "\n🚀 Editor URL:"
puts "   #{editor_url}"
puts "\n💡 To access the editor, visit the URL above in your browser."
puts "="*80
