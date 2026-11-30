<script lang="ts">
	import ServicePageLayout from '#lib/components/ServicePageLayout.svelte';
	import { getService } from '#lib/content/services.ts';

	const service = getService('ptsd-therapy-wheat-ridge-co')!;
</script>

<!--
	No hero image yet. The old site reused the trauma page's artwork here, and
	repeating it would undo the point of giving each page its own. Janel needs
	to pick one; until then the text-only hero stands on its own.
-->
<ServicePageLayout {service} />
