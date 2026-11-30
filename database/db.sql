CREATE DATABASE tiendaperu;
USE tiendaperu;

-- NOTAS
CREATE TABLE IF NOT EXISTS productos
(
	id 			INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    marca		VARCHAR(100) 	NOT NULL,
    descripcion VARCHAR(200) 	NOT NULL,
    precio 		DECIMAL(10,2)	NOT NULL,
    stock 		INT UNSIGNED 	NOT NULL DEFAULT 0,
    create_at	DATETIME 		NOT NULL DEFAULT NOW(),
    update_at	DATETIME 		NULL
)ENGINE = INNODB;

CREATE TABLE IF NOT EXISTS tiendas
(
	id 			INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    ciudad		VARCHAR(100)	NOT NULL,
    direccion	VARCHAR(100)	NOT NULL,
    telefono	VARCHAR(20)		NOT NULL,
    responsable	VARCHAR(100) 	NOT NULL,
    apertura	TIME 			NOT NULL,
    cierre		TIME 			NOT NULL,
    create_at	DATETIME		NOT NULL DEFAULT NOW(),	
    update_at	DATETIME		NULL
)ENGINE = INNODB;

INSERT INTO productos 
	(marca, descripcion, precio, stock)
    VALUES
    ('Samsung', 'TV 55', 2500, 10),
    ('LG', 'Lavadora', 1200, 3),
    ('Sony', 'Playstation 5', 3200, 2);
    
    
INSERT INTO tiendas (ciudad, direccion, telefono, responsable, apertura, cierre)
VALUES ('Lima', 'Av. Arequipa 123', '987654321', 'Carlos Ruiz', '08:00', '20:00');

SELECT * FROM productos;
SELECT * FROM tiendas;