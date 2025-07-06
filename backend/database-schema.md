# Esquema do Banco de Dados da Aplicação de Locação de Betoneiras

Este documento descreve a estrutura do banco de dados utilizada pela aplicação.

## Diagrama Entidade-Relacionamento (ERD)

```mermaid
erDiagram
    users {
        varchar id PK "ID do Usuário (PK)"
        varchar name "Nome"
        varchar email "Email (Único)"
        varchar password_hash "Hash da Senha"
        varchar role "Role (client, admin)"
        timestamp created_at "Data de Criação"
        timestamp updated_at "Data de Atualização"
    }

    concrete_mixers {
        varchar serial_code PK "Código de Série da Betoneira (PK)"
        varchar model "Modelo"
        int capacity_liters "Capacidade (L)"
        decimal daily_rate_brl "Diária (R$)"
        varchar status "Status (available, rented, maintenance)"
        varchar image_url "URL da Imagem (Opcional)"
        text description "Descrição (Opcional)"
        decimal power "Potência (CV) (Opcional)"
        varchar voltagem "Voltagem (Opcional)"
        timestamp created_at "Data de Criação"
        timestamp updated_at "Data de Atualização"
    }

    rentals {
        varchar id PK "ID do Aluguel (PK)"
        varchar user_id FK "ID do Usuário (FK)"
        varchar concrete_mixer_id FK "Código de Série da Betoneira (FK)"
        varchar delivery_address "Endereço de Entrega"
        date start_date "Data de Início"
        date end_date "Data de Fim"
        decimal total_price_brl "Preço Total (R$)"
        varchar status "Status (pending, confirmed, active, completed, cancelled)"
        timestamp created_at "Data de Criação"
        timestamp updated_at "Data de Atualização"
    }

    users ||--o{ rentals : "aluga"
    concrete_mixers ||--o{ rentals : "é alugada em"

```

## Descrição das Tabelas

### `users`
Armazena informações sobre os usuários da plataforma.
- `id`: Identificador único do usuário (Chave Primária).
- `name`: Nome do usuário.
- `email`: Endereço de email do usuário (deve ser único).
- `password_hash`: Hash da senha do usuário.
- `role`: Papel do usuário no sistema (ex: 'client', 'admin').
- `created_at`: Timestamp de quando o registro foi criado.
- `updated_at`: Timestamp da última atualização do registro.

### `concrete_mixers`
Armazena informações sobre as betoneiras disponíveis para locação.
- `serial_code`: Código de série único da betoneira (Chave Primária).
- `model`: Modelo da betoneira.
- `capacity_liters`: Capacidade da betoneira em litros.
- `daily_rate_brl`: Custo da diária de aluguel em Reais (BRL).
- `status`: Status atual da betoneira (ex: 'available', 'rented', 'maintenance').
- `image_url`: URL para uma imagem da betoneira (opcional).
- `description`: Descrição textual da betoneira (opcional).
- `power`: Potência da betoneira em Cavalos Vapor (CV) (opcional).
- `voltage`: Voltagem da betoneira (ex: '110V', '220V') (opcional).
- `created_at`: Timestamp de quando o registro foi criado.
- `updated_at`: Timestamp da última atualização do registro.

### `rentals`
Armazena informações sobre os aluguéis de betoneiras realizados pelos usuários.
- `id`: Identificador único do aluguel (Chave Primária).
- `user_id`: Referência ao `id` do usuário que realizou o aluguel (Chave Estrangeira para `users.id`).
- `concrete_mixer_id`: Referência ao `serial_code` da betoneira alugada (Chave Estrangeira para `concrete_mixers.serial_code`).
- `delivery_address`: Endereço completo para a entrega da betoneira.
- `start_date`: Data de início do período de aluguel.
- `end_date`: Data de término do período de aluguel.
- `total_price_brl`: Preço total calculado para o aluguel.
- `status`: Status atual do aluguel (ex: 'pending', 'confirmed', 'active', 'completed', 'cancelled').
- `created_at`: Timestamp de quando o registro foi criado.
- `updated_at`: Timestamp da última atualização do registro.