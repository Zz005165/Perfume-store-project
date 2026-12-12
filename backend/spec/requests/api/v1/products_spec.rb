require 'rails_helper'

RSpec.describe "Api::V1::Products", type: :request do
  let!(:category) { Category.create!(name: "Test Category") }
  let!(:product) { Product.create!(name: "Test Perfume", price: 100.0, category: category) }

  describe "GET /api/v1/products" do
    it "returns a successful response and lists products" do
      get "/api/v1/products"
      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json["data"]).to be_an(Array)
      expect(json["meta"]).to include("current_page", "per_page", "total_count")
    end
  end

  describe "GET /api/v1/products/:id" do
    it "returns the requested product" do
      get "/api/v1/products/#{product.id}"
      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json["name"]).to eq("Test Perfume")
    end

    it "returns a 404 error if product not found" do
      get "/api/v1/products/99999"
      expect(response).to have_http_status(:not_found)
      json = JSON.parse(response.body)
      expect(json["error"]["code"]).to eq(404)
      expect(json["error"]["message"]).to eq("Not Found")
    end
  end

  describe "POST /api/v1/products" do
    it "creates a new product with valid parameters" do
      post "/api/v1/products", params: { product: { name: "New Perfume", price: 150.0, category_id: category.id } }
      expect(response).to have_http_status(:created)
      expect(Product.count).to eq(2)
    end

    it "returns a 422 error with invalid parameters" do
      post "/api/v1/products", params: { product: { name: "", price: 150.0, category_id: category.id } }
      expect(response).to have_http_status(:unprocessable_entity)
      json = JSON.parse(response.body)
      expect(json["error"]["code"]).to eq(422)
      expect(json["error"]["details"]).to include("Name can't be blank")
    end
  end

  describe "PATCH /api/v1/products/:id" do
    it "updates the product" do
      patch "/api/v1/products/#{product.id}", params: { product: { name: "Updated Perfume" } }
      expect(response).to have_http_status(:ok)
      expect(product.reload.name).to eq("Updated Perfume")
    end
  end

  describe "DELETE /api/v1/products/:id" do
    it "deletes the product" do
      delete "/api/v1/products/#{product.id}"
      expect(response).to have_http_status(:no_content)
      expect(Product.exists?(product.id)).to be_falsey
    end
  end
end