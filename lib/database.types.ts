export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];
type Table<Row,Insert=Partial<Row>,Update=Partial<Row>> = { Row:Row; Insert:Insert; Update:Update; Relationships:[] };
export type Database = {
  public: {
    Tables: {
      categories: Table<{id:string;name_ar:string;slug:string;description:string|null;sort_order:number;is_active:boolean;created_at:string;updated_at:string}>;
      profiles: Table<{id:string;display_name:string;phone:string|null;role:string;account_status:string;created_at:string;updated_at:string}>;
      products: Table<{id:string;seller_id:string|null;category_id:string|null;name_ar:string;description:string|null;brand:string|null;model:string|null;condition:string;price_egp:number|null;stock_quantity:number;sku:string|null;image_urls:string[];is_active:boolean;is_demo:boolean;warranty_text:string|null;created_at:string;updated_at:string}>;
      shipping_centers: Table<{id:string;name:string;address:string;phone:string|null;maps_url:string|null;is_active:boolean;created_at:string;updated_at:string}>;
      orders: Table<{id:string;user_id:string;order_number:number;customer_name:string;phone:string;address:string;shipping_center_id:string|null;payment_method:string;payment_status:string;status:string;subtotal_egp:number;shipping_egp:number|null;notes:string|null;created_at:string;updated_at:string}>;
      order_items: Table<{id:string;order_id:string;product_id:string|null;product_name:string;quantity:number;unit_price_egp:number;created_at:string}>;
      partner_applications: Table<{id:string;user_id:string;business_name:string;contact_phone:string;city:string;activity_description:string|null;status:string;admin_notes:string|null;created_at:string;updated_at:string}>;
      partner_conversations: Table<{id:string;participant_a:string;participant_b:string|null;is_group:boolean;created_at:string}>;
      partner_messages: Table<{id:string;conversation_id:string;sender_id:string;body:string;created_at:string}>;
      product_reviews: Table<{id:string;product_id:string;user_id:string;rating:number;review_text:string|null;is_verified_purchase:boolean;is_published:boolean;created_at:string}>;
      support_tickets: Table<{id:string;user_id:string;subject:string;message:string;status:string;created_at:string;updated_at:string}>;
    };
    Views: Record<string, never>;
    Functions: {
      create_store_order: { Args: {p_items:Json;p_customer_name:string;p_phone:string;p_address:string;p_payment_method:string;p_shipping_center_id?:string|null;p_notes?:string|null}; Returns: {order_id:string;order_number:number;subtotal_egp:number}[] };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};