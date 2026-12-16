import type { CaseStudy } from "@/types";

/** Written from the author's LinkedIn project entry and the project's presentation deck. */
export const wajbatiStudy: CaseStudy = {
  summary:
    "A RAG-based dietary chatbot that gives personalized meal recommendations for users with conditions such as diabetes, allergies or specific lifestyle needs. I built it as an ML engineer for the final project of my Zaka AI training.",
  role: "ML engineer",
  period: "Mar 2025 - May 2025",
  status: "Final project of the Zaka training, working prototype",
  facts: [{ label: "Team", value: "Three people" }],
  highlights: [
    "Prepared 100K+ recipe records and built the retrieval pipeline and the Gradio interface.",
    "Fine-tuned Mistral, Gemma and Llama with LoRA under GPU limits, then compared them with RAG.",
    "Chose RAG because it generalized better on questions the model had not seen.",
  ],
  links: [],
  sections: [
    {
      id: "overview",
      title: "The problem",
      blocks: [
        {
          type: "paragraph",
          text: "Most recipe sites and meal-planning apps give one-size-fits-all advice and do not account for health conditions or allergies. Filtering manually for low-carb, gluten-free or heart-healthy takes minutes per search, which makes healthy eating hard to sustain.",
        },
        {
          type: "paragraph",
          text: "Wajbati answers in a chat, in real time, with recipes tailored to each user's dietary restrictions, health goals and preferences.",
        },
      ],
    },
    {
      id: "role",
      title: "My role",
      blocks: [
        {
          type: "paragraph",
          text: "I was the ML engineer in a team of three, with a data science engineer and another ML engineer. It was the final project we built and presented at the end of the Zaka machine learning training.",
        },
        {
          type: "list",
          items: [
            "Prepared 100K+ entries from the RecipeNLG dataset, adding fields such as ingredients, tags and meal type.",
            "Built the retrieval-augmented generation pipeline and the Gradio interface.",
            "Fine-tuned and compared several language models under GPU limits.",
            "Wrote the prompts that keep the chatbot on topic and reduce hallucination.",
          ],
        },
      ],
    },
    {
      id: "approach",
      title: "How it works",
      blocks: [
        {
          type: "stats",
          items: [
            { value: "100K+", label: "Recipes prepared" },
            { value: "Top 3", label: "Recipes retrieved per question" },
            { value: "3", label: "Models fine-tuned and compared" },
          ],
        },
        {
          type: "flow",
          label: "Wajbati RAG pipeline",
          caption:
            "Answers come from the retrieved recipes, not from what the model remembers.",
          stages: [
            [
              { label: "Recipe index", detail: "RecipeNLG, embedded and stored in Chroma" },
              { label: "User question", detail: "plus the last 3 chat turns" },
            ],
            [{ label: "Retrieval", detail: "top 3 recipes" }],
            [{ label: "Generation", detail: "Mistral-7B-Instruct with Unsloth", highlight: true }],
            [{ label: "Answer", detail: "recipe topics only" }],
          ],
        },
      ],
    },
    {
      id: "details",
      title: "Pipeline details",
      collapsed: true,
      blocks: [
        {
          type: "cards",
          items: [
            {
              title: "Data preparation",
              text: "I extracted 100K entries from the RecipeNLG dataset, then cleaned them, handled missing values and inconsistencies, and added dietary tags and meal types.",
            },
            {
              title: "Retrieval",
              text: "Each recipe row is one chunk. Chunks are turned into embeddings with Hugging Face models and stored in Chroma, and the top three most similar chunks are retrieved for each question.",
            },
            {
              title: "Generation",
              text: "Mistral-7B-Instruct, loaded with Unsloth for fast low-memory inference, generates the answer from the retrieved recipes.",
            },
            {
              title: "Prompt design",
              text: "Custom prompts make the bot answer only recipe-related questions, refuse out-of-scope ones politely and use the last three chat turns as context.",
            },
          ],
        },
      ],
    },
    {
      id: "decisions",
      title: "RAG over fine-tuning",
      blocks: [
        {
          type: "table",
          caption:
            "RAG also solved the noisy recipe dataset problem, since answers come from retrieved recipes instead of what the model remembers.",
          columns: ["Approach", "Models", "Result"],
          rows: [
            [
              "LoRA fine-tuning",
              "Mistral, Gemma, Llama",
              "Fit the GPU limits, but generalized worse on questions the model had not seen.",
            ],
            [
              "RAG (chosen)",
              "Mistral-7B-Instruct with Chroma",
              "Generalized better on unseen questions, with answers grounded in retrieved recipes.",
            ],
          ],
        },
      ],
    },
    {
      id: "learned",
      title: "What I learned",
      collapsed: true,
      blocks: [
        {
          type: "list",
          items: [
            "How to build and evaluate a RAG pipeline and when it beats fine-tuning.",
            "How to work under hardware limits.",
            "How to fix prompt, greeting and chat-history problems that make a chatbot unreliable.",
          ],
        },
      ],
    },
  ],
};
