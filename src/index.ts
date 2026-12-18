import { App } from "@slack/bolt";
import { VercelReceiver } from "@vercel/slack-bolt";
import { config } from "dotenv";

config();

const receiver = new VercelReceiver();

const app = new App({
	token: process.env.SLACK_BOT_TOKEN!,
	signingSecret: process.env.SLACK_SIGNING_SECRET!,
	receiver,
	deferInitialization: true,
});

app.event("member_joined_channel", async ({ event, say }) => {
	if (event.channel === process.env.CHANNEL_ID) {
		await say(`:sleeping: hii, <@${event.user}>! welcome to the studio`);
	}
});

app.command("/donate-coffee-to-pepe", async ({ command, ack, respond }) => {
	await ack();
	await respond(
		`:coffee-wx: yum, <@${command.user_id}>! thank you for the coffee, i really needed it...`,
	);
});

app.message(/tired/i, async ({ message, say, client }) => {
	await client.reactions.add({
		channel: message.channel,
		name: ":tired:",
		timestamp: message.ts,
	});
});

export default { fetch: receiver.fetch };
