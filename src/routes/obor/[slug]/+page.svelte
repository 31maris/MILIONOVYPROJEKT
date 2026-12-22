<script lang="ts">
	import Directory from '#lib/components/Directory.svelte';
	import { tradeTopics } from '#lib/site.ts';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<Directory topic={data.topic} base="obor" others={tradeTopics} />
