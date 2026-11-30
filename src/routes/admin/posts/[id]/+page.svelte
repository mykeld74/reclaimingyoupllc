<script lang="ts">
	import PostEditor from '#lib/components/PostEditor.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

{#key data.post.id}
	<!--
		SvelteKit reuses this component across /admin/posts/new and
		/admin/posts/[id], so without the key the editor's local state would
		survive the move and show the previous post's text.
	-->
	<PostEditor post={data.post} isNew={data.isNew} {form} />
{/key}
