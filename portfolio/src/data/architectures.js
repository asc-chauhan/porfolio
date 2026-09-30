// Architecture diagrams for projects and experience

export const ecommerceArch = {
  width: 440,
  height: 240,
  nodes: [
    // Frontend
    { id: "react", label: "React + Vite", x: 60, y: 30 },
    { id: "redux", label: "Redux", x: 170, y: 30 },
    // Backend layers
    { id: "security", label: "Spring Security", x: 320, y: 30 },
    { id: "controller", label: "Controllers", x: 75, y: 95 },
    { id: "dto", label: "DTO + Mapper", x: 215, y: 95 },
    { id: "service", label: "Service Layer", x: 360, y: 95 },
    // Data + External
    { id: "jpa", label: "JPA Specs", x: 75, y: 165 },
    { id: "stripe", label: "Stripe API", x: 215, y: 165 },
    { id: "swagger", label: "Swagger UI", x: 355, y: 165 },
    { id: "db", label: "PostgreSQL", x: 120, y: 220 },
    { id: "render", label: "Render", x: 300, y: 220 },
  ],
  edges: [
    { from: "react", to: "redux" },
    { from: "redux", to: "security" },
    { from: "security", to: "controller" },
    { from: "controller", to: "dto" },
    { from: "dto", to: "service" },
    { from: "service", to: "jpa" },
    { from: "service", to: "stripe" },
    { from: "service", to: "swagger" },
    { from: "jpa", to: "db" },
    { from: "db", to: "render" },
  ],
};

export const resumeLensArch = {
  width: 440,
  height: 210,
  nodes: [
    // Request flow
    { id: "upload", label: "PDF Upload", x: 65, y: 30 },
    { id: "fastapi", label: "FastAPI", x: 195, y: 30 },
    { id: "async", label: "asyncio Task", x: 345, y: 30 },
    // Processing pipeline
    { id: "pdf2img", label: "pdf2image", x: 130, y: 105 },
    { id: "gemini", label: "Gemini 2.5", x: 300, y: 105 },
    // Storage + State
    { id: "mongo", label: "MongoDB", x: 80, y: 180 },
    { id: "state", label: "State Machine", x: 230, y: 180 },
    { id: "render", label: "Render", x: 370, y: 180 },
  ],
  edges: [
    { from: "upload", to: "fastapi" },
    { from: "fastapi", to: "async" },
    { from: "async", to: "pdf2img" },
    { from: "pdf2img", to: "gemini" },
    { from: "fastapi", to: "mongo" },
    { from: "gemini", to: "mongo" },
    { from: "mongo", to: "state" },
    { from: "state", to: "render" },
  ],
};

export const nielsenArch = {
  width: 440,
  height: 280,
  nodes: [
    // Label
    { id: "blabel", label: "BACKEND APIs", x: 220, y: 15, color: "rgba(100, 255, 218, 0.3)" },
    // Backend row
    { id: "spring", label: "Spring Boot", x: 55, y: 55 },
    { id: "opensearch", label: "OpenSearch", x: 175, y: 55 },
    { id: "cache", label: "Caffeine", x: 305, y: 55 },
    { id: "k6", label: "k6 Load Test", x: 410, y: 55 },
    // Label
    { id: "plabel", label: "DATA PIPELINE", x: 220, y: 110, color: "rgba(100, 255, 218, 0.3)" },
    // Pipeline row
    { id: "airflow", label: "Airflow", x: 55, y: 150 },
    { id: "emr", label: "EMR", x: 155, y: 150 },
    { id: "spark", label: "Scala/Spark", x: 270, y: 150 },
    { id: "s3", label: "S3 Parquet", x: 390, y: 150 },
    // Validation row
    { id: "dqc", label: "DQC SDK", x: 155, y: 220 },
    { id: "dashboard", label: "DQA Dashboard", x: 290, y: 220 },
    { id: "cicd", label: "CI/CD", x: 390, y: 220 },
  ],
  edges: [
    { from: "spring", to: "opensearch" },
    { from: "opensearch", to: "cache" },
    { from: "cache", to: "k6" },
    { from: "airflow", to: "emr" },
    { from: "emr", to: "spark" },
    { from: "spark", to: "s3" },
    { from: "spark", to: "dqc" },
    { from: "dqc", to: "dashboard" },
    { from: "s3", to: "cicd" },
  ],
};

export const texasArch = {
  width: 380,
  height: 145,
  nodes: [
    { id: "python", label: "Python", x: 50, y: 38 },
    { id: "i2c", label: "I2C Bus", x: 130, y: 38 },
    { id: "eeprom", label: "EEPROM", x: 210, y: 38 },
    { id: "mcu", label: "Motor MCU", x: 210, y: 108 },
    { id: "motor", label: "BLDC Motor", x: 320, y: 65 },
    { id: "output", label: "Speed/Torq", x: 320, y: 108 },
  ],
  edges: [
    { from: "python", to: "i2c" },
    { from: "i2c", to: "eeprom" },
    { from: "eeprom", to: "mcu" },
    { from: "mcu", to: "motor" },
    { from: "mcu", to: "output" },
  ],
};
