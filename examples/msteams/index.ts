import { OpenRouter } from "@openrouter/sdk";

import { BotApp } from "botas-express";

type Message = {
    role: "user" | "assistant" | "system";
    content: string;
}

const botApp = new BotApp();

const openRouter = new OpenRouter({
    apiKey: process.env["OPENROUTER_API_KEY"] ?? "",
    debugLogger: console
});

const model = "openai/gpt-5.4-nano";

const messages: Message[] = [
    {
        role: "system",
        content: "You are a helpful assistant for Microsoft Teams users.",
    }
];

botApp.on('message', async (context) => {
    await context.sendTyping();
    messages.push({
        role: "user",
        content: context.activity.text || "",
    });
    
    const result = await openRouter.chat.send({
        chatRequest: {
            messages,
            stream: false,
            model
        },
        appTitle: "MSTeams BotAS Example"
    });

    const response = await result.choices[0].message.content;
    messages.push({
        role: "assistant",
        content: response,
    });
    await context.send(response);
})

botApp.start();

