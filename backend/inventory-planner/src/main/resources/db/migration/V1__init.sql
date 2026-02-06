create table product (
  id uuid primary key,
  code varchar(50) not null unique,
  name varchar(120) not null,
  unit_price numeric(19, 2) not null check (unit_price >= 0)
);

create table raw_material (
  id uuid primary key,
  code varchar(50) not null unique,
  name varchar(120) not null,
  stock_quantity numeric(19, 3) not null check (stock_quantity >= 0)
);

create table product_material (
  id uuid primary key,
  product_id uuid not null references product(id) on delete cascade,
  raw_material_id uuid not null references raw_material(id) on delete restrict,
  quantity_required numeric(19, 3) not null check (quantity_required > 0),
  constraint uq_product_raw unique (product_id, raw_material_id)
);

create index ix_product_material_product_id on product_material(product_id);
create index ix_product_material_raw_material_id on product_material(raw_material_id);
