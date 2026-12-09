from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # "stub" = deterministischer Fake (lokal/Tests), "bedrock" = echtes Claude
    llm_backend: str = "stub"
    bedrock_model_id: str = "eu.anthropic.claude-sonnet-5-5"
    aws_region: str = "eu-central-1"
    max_tool_rounds: int = 4
    # Nur lokal nötig (Next :3000 -> API :8000); im Deployment gleiche Origin über CloudFront
    cors_origins: list[str] = []
    # „Frag den Energy Manager“: /api/chat nur bei HS_CHAT_AKTIV=true (Web: CHAT_AKTIV in apps/web/lib/chatKontext.ts)
    chat_aktiv: bool = False

    # "memory" (lokal/Tests) oder "aws" (DynamoDB + S3)
    feedback_backend: str = "memory"
    feedback_table: str = ""
    feedback_bucket: str = ""

    # Wissensbasis: "memory" (lokal/Tests, Startbestand) oder "aws" (DynamoDB)
    wissen_backend: str = "memory"
    wissen_table: str = ""

    # Wissenslücken des Support-Agenten: "memory" (lokal/Tests) oder "aws" (DynamoDB)
    luecken_backend: str = "memory"
    luecken_table: str = ""

    model_config = {"env_prefix": "HS_"}
