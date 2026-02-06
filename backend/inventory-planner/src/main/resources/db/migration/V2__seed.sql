insert into raw_material (id, code, name, stock_quantity) values
('11111111-1111-1111-1111-111111111111', 'RM001', 'Polyethylene (kg)', 120.000),
('22222222-2222-2222-2222-222222222222', 'RM002', 'Ink (l)',            10.000),
('33333333-3333-3333-3333-333333333333', 'RM003', 'Adhesive (kg)',       25.000);

insert into product (id, code, name, unit_price) values
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'P001', 'Standard Bag',  19.90),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'P002', 'Premium Bag',   29.90);

-- BOM: Standard Bag
insert into product_material (id, product_id, raw_material_id, quantity_required) values
('c1c1c1c1-c1c1-c1c1-c1c1-c1c1c1c1c1c1', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 0.300),
('c2c2c2c2-c2c2-c2c2-c2c2-c2c2c2c2c2c2', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '22222222-2222-2222-2222-222222222222', 0.020);

-- BOM: Premium Bag (consome mais PE e adhesive)
insert into product_material (id, product_id, raw_material_id, quantity_required) values
('d1d1d1d1-d1d1-d1d1-d1d1-d1d1d1d1d1d1', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '11111111-1111-1111-1111-111111111111', 0.500),
('d2d2d2d2-d2d2-d2d2-d2d2-d2d2d2d2d2d2', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '33333333-3333-3333-3333-333333333333', 0.100);
