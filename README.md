# SolAgri - Smart Solar Solutions for Agriculture

![SolAgri Logo](frontend/src/assets/images/solar-farm.svg)

SolAgri is a comprehensive web application that helps farmers and agricultural professionals calculate and optimize their solar panel needs for sustainable farming. The platform uses AI-powered predictions to provide accurate solar panel requirements, cost estimates, and detailed explanations for agricultural irrigation systems.

## 🌟 Features

### Core Functionality
- **Solar Panel Calculator**: Calculate the exact number of solar panels needed for agricultural irrigation
- **AI-Powered Predictions**: Uses Groq AI (LLaMA 3.1) for intelligent solar panel recommendations
- **Cost Estimation**: Get accurate cost estimates in MAD (Moroccan Dirham)
- **Soil Type Analysis**: Considers different soil types (sandy, clay, loam) for water requirement adjustments
- **Seed-Specific Calculations**: Database-driven water requirements for different crop types

### User Management
- **User Registration & Authentication**: Secure user accounts with JWT tokens
- **Prediction History**: Save and manage your solar panel predictions
- **Public/Private Predictions**: Share predictions with the community or keep them private
- **Advanced Predictions**: Enhanced prediction features with additional parameters

### Community Features
- **Public Predictions**: Browse and learn from community-shared predictions
- **Feedback System**: Rate and provide feedback on predictions
- **Support System**: Submit support tickets and get help from administrators

## 🛠️ Technology Stack

### Backend
- **Java 17** - Core programming language
- **Spring Boot 3.4.4** - Application framework
- **Spring Data JPA** - Data persistence layer
- **MySQL 8.3.0** - Database management
- **Maven** - Dependency management
- **Lombok** - Code generation
- **Thymeleaf** - Server-side templating

### Frontend
- **Angular 17.3.0** - Frontend framework
- **TypeScript 5.4.2** - Type-safe JavaScript
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **RxJS 7.8.0** - Reactive programming
- **JWT Decode** - Token handling

### AI & External Services
- **Groq AI API** - LLaMA 3.1-8b-instant model for predictions
- **RESTful APIs** - Service communication

## 📁 Project Structure

```
SolAgri/
├── frontend/                    # Angular frontend application
│   ├── src/app/
│   │   ├── components/         # Angular components
│   │   │   ├── home/          # Landing page
│   │   │   ├── prediction/    # Solar calculator
│   │   │   ├── predictions/   # User predictions history
│   │   │   ├── public-predictions/ # Community predictions
│   │   │   ├── advanced-prediction/ # Enhanced predictions
│   │   │   ├── login/         # Authentication
│   │   │   ├── register/      # User registration
│   │   │   ├── feedback/      # Feedback system
│   │   │   ├── support/       # Support tickets
│   │   │   └── navbar/        # Navigation component
│   │   ├── services/          # Angular services
│   │   └── assets/           # Static assets
│   └── package.json
├── src/main/java/com/example/solagri/
│   ├── controller/            # REST controllers
│   ├── model/               # JPA entities
│   ├── repository/          # Data access layer
│   ├── service/            # Business logic
│   ├── dto/               # Data transfer objects
│   └── config/            # Configuration classes
├── src/main/resources/
│   ├── application.properties # Configuration
│   └── templates/          # Thymeleaf templates
└── pom.xml                 # Maven configuration
```

## 🚀 Getting Started

### Prerequisites
- Java 17 or higher
- Node.js 18+ and npm
- MySQL 8.0+
- Maven 3.6+

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd SolAgri
   ```

2. **Backend Setup**
   ```bash
   # Configure database in src/main/resources/application.properties
   # Update the following properties:
   # - spring.datasource.url
   # - spring.datasource.username
   # - spring.datasource.password
   # - groq.api.key
   
   # Run the application
   mvn spring-boot:run
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Access the Application**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:8080

### Database Configuration

Update `src/main/resources/application.properties`:

```properties
# Database configuration
spring.datasource.url=jdbc:mysql://localhost:3306/solagri?useSSL=false&serverTimezone=UTC
spring.datasource.username=your_username
spring.datasource.password=your_password

# Groq AI API Key
groq.api.key=your_groq_api_key
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Predictions
- `POST /api/predictions` - Create new prediction
- `GET /api/predictions` - Get user predictions
- `GET /api/predictions/public` - Get public predictions
- `GET /api/predictions/{id}` - Get specific prediction

### Advanced Features
- `POST /api/predictions/advanced` - Create advanced prediction
- `POST /api/feedback` - Submit feedback
- `POST /api/support` - Create support ticket

## 🌱 How It Works

### Solar Panel Calculation Process

1. **Input Collection**: Users provide:
   - Seed type (crop type)
   - Land surface area (m²)
   - Water depth (m)
   - Water traveling distance (m)
   - Soil type (optional)

2. **Water Requirement Calculation**:
   ```
   water_liters = land_surface × water_per_m2 × soil_multiplier
   ```

3. **Power Calculation**:
   ```
   power_kW = (water_liters × 1 × 9.81 × (water_depth + water_traveling_distance) / 0.8) / 1000
   ```

4. **Solar Panel Requirements**:
   ```
   panels = ceil(power_kW / 0.3)
   surface_area = panels × 2
   cost = panels × 5000 MAD
   ```

5. **AI Enhancement**: Groq AI provides detailed explanations and optimizations

## 🎯 Use Cases

- **Farmers**: Calculate solar panel needs for irrigation systems
- **Agricultural Consultants**: Provide accurate solar solutions to clients
- **Renewable Energy Companies**: Estimate project requirements
- **Students & Researchers**: Learn about solar energy in agriculture

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:
- Email: info@solagri.com
- Phone: (555) 123-4567
- Create an issue in the repository

## 🔮 Future Enhancements

- [ ] Weather integration for more accurate predictions
- [ ] Mobile application
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Integration with IoT sensors
- [ ] Carbon footprint calculations

---

**SolAgri** - Empowering agriculture through sustainable solar solutions. 🌱⚡
