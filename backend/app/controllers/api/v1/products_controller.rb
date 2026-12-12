module Api
  module V1
    class ProductsController < ApplicationController
      before_action :set_product, only: [:show, :update, :destroy]

      def index
        products = Product.includes(:category)

        if params[:category_id].present?
          products = products.where(category_id: params[:category_id])
        end
        
        if params[:sort].present?
          case params[:sort]
          when 'price_asc' then products = products.order(price: :asc)
          when 'price_desc' then products = products.order(price: :desc)
          when 'name_asc' then products = products.order(name: :asc)
          else products = products.order(created_at: :desc)
          end
        else
          products = products.order(created_at: :desc)
        end

        page = params[:page].to_i > 0 ? params[:page].to_i : 1
        per_page = params[:per_page].to_i > 0 ? params[:per_page].to_i : 10
        total_count = products.count
        products = products.offset((page - 1) * per_page).limit(per_page)

        render json: {
          data: products,
          meta: {
            current_page: page,
            per_page: per_page,
            total_count: total_count
          }
        }, status: :ok
      end

      def show
        render json: @product, status: :ok
      end

      def create
        product = Product.new(product_params)
        if product.save
          render json: product, status: :created
        else
          render_error(422, "Validation Failed", product.errors.full_messages)
        end
      end

      def update
        if @product.update(product_params)
          render json: @product, status: :ok
        else
          render_error(422, "Validation Failed", @product.errors.full_messages)
        end
      end

      def destroy
        @product.destroy
        head :no_content
      end

      private

      def set_product
        @product = Product.find(params[:id])
      rescue ActiveRecord::RecordNotFound
        render_error(404, "Not Found", "Product not found")
      end

      def product_params
        params.require(:product).permit(:name, :price, :category_id)
      end

      def render_error(code, message, details)
        render json: {
          error: {
            code: code,
            message: message,
            details: Array(details)
          }
        }, status: code
      end
    end
  end
end