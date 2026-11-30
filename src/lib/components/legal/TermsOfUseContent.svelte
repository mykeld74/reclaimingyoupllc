<script lang="ts">
	import { site, mailto, fullAddress } from '#lib/site.ts';
</script>

<p>
	These terms govern your use of the {site.name} website. By using this site, you agree to them.
</p>

<h2>Use of website content</h2>
<p>
	The content on this website is provided for informational and educational purposes only. It is not
	a substitute for professional medical, psychological, or mental health advice, diagnosis, or
	treatment.
</p>
<p>
	Use of this website does not create a therapist–client relationship with {site.therapist.name}
	or {site.name}. That includes viewing the site and sending a message through it. A
	therapist–client relationship is established only through a signed agreement and an appointment.
</p>
<p>
	Always seek the advice of a qualified health provider with any questions about a medical or mental
	health condition. Never disregard professional advice, or delay seeking it, because of something
	you read here.
</p>

<h2>Website provided “as is”</h2>
<p>
	Information on this site is general in nature. It is provided without warranties of any kind,
	express or implied, as to accuracy, completeness, reliability, or availability. Your use of the
	site is at your own risk.
</p>

<h2>Limitation of liability</h2>
<p>
	To the fullest extent permitted by law, {site.name} is not liable for any direct, indirect, incidental,
	or consequential damages arising out of your use of, or inability to use, this website.
</p>

<h2>Links to third-party websites</h2>
<p>
	This website may link to external sites and social profiles. Those links are provided for
	convenience only. {site.name} does not control and is not responsible for the content, security, or
	privacy practices of any third-party site.
</p>

<h2>Website availability</h2>
<p>
	{site.name} may change, suspend, or discontinue any part of this website at any time without notice,
	and is not liable for any unavailability.
</p>

<h2>Governing law</h2>
<p>
	These terms are governed by the laws of the State of Colorado, without regard to its
	conflict-of-law provisions.
</p>

<h2>Changes to these terms</h2>
<p>
	These terms may be updated from time to time. Changes take effect when posted, with a revised
	“last updated” date. Continuing to use the site means you accept the current terms.
</p>

<h2>Contact</h2>
<p>
	{site.name}<br />
	{fullAddress}<br />
	<a href={mailto}>{site.contact.email}</a><br />
	<a href={site.contact.phoneHref}>{site.contact.phone}</a>
</p>

<style>
	h2 {
		font-size: var(--fs-h4);
	}
</style>
