class AccountsController < ApplicationController
  def index
    @accounts = Account.all.includes(:maglev_site)
  end
end

