# Quantafin LLM Experimentation Environment

This directory contains the Docker environment for LLM experimentation and fine-tuning.

## Getting Started

1. Start the LLM sandbox:
```bash
docker-compose up llm-sandbox
```

2. Access Jupyter Lab at: http://localhost:8888
   - Token: `quantafin-dev-token`

3. Access model API at: http://localhost:8080

## Available Libraries

- **LLM Frameworks**: transformers, torch, langchain, openai, anthropic
- **Data Science**: pandas, numpy, matplotlib, seaborn, plotly
- **Financial Data**: yfinance, alpha-vantage, polygon-api-client
- **ML Tools**: scikit-learn, datasets, accelerate, peft

## Model Experimentation Plan

### Week 1-2: Model Selection
- [ ] Benchmark Llama 3.1 8B vs 70B
- [ ] Test Mistral 7B vs 8x7B
- [ ] Evaluate Grok (if available)
- [ ] Compare performance on financial Q&A

### Week 3-4: Fine-tuning
- [ ] Prepare financial dataset
- [ ] Fine-tune selected model on:
  - Stock analysis explanations
  - Market sentiment analysis
  - Risk assessment
  - Educational content

### Week 5-6: Integration
- [ ] Deploy fine-tuned model API
- [ ] Create FastAPI wrapper
- [ ] Integrate with GraphQL backend

## File Structure

```
services/llm/
├── notebooks/          # Jupyter notebooks for experimentation
├── models/             # Downloaded and fine-tuned models
├── datasets/           # Training and evaluation datasets
├── scripts/            # Training and evaluation scripts
├── api/                # Model serving API
└── configs/            # Model and training configurations
```

## Notes

- The container runs as user `quantafin` for security
- Models and datasets are cached in Docker volumes
- Use the `llm-cache` volume to persist downloaded models
- The API endpoint (port 8080) is ready for model serving
