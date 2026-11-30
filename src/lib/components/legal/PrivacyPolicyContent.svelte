<script lang="ts">
	import { site, mailto, fullAddress } from '#lib/site.ts';
</script>

<p>
	{site.name} respects your privacy. This policy explains what this website does and does not collect.
</p>

<div class="callout">
	<p>
		<strong>This policy covers the website only.</strong> Protected health information shared in the course
		of therapy is governed separately by HIPAA and by the Notice of Privacy Practices you receive as a
		client.
	</p>
</div>

<h2>Information we do not collect</h2>
<p>
	This website does not have contact forms, account registration, logins, or purchases. It does not
	ask you for personal information, and it does not sell or share personal information with third
	parties for advertising.
</p>

<h2>Standard server log files</h2>
<p>
	Like most websites, this site's host records standard log data: IP address, browser type, internet
	service provider, referring and exit pages, and date and time stamps. This information is not
	linked to anything personally identifiable and is used only to understand site performance and
	administer the site.
</p>

<h2>Cookies and analytics</h2>
<p>
	This site uses only the cookies necessary for it to function. Any aggregate analytics are used to
	understand which pages are useful, never to identify individual visitors.
</p>

<h2>Email communications</h2>
<p>
	If you email {site.name} directly, your message and email address are used solely to respond to you.
	Email is not a secure channel — please do not send clinical details, health information, or anything
	else sensitive by email.
</p>

<h2>Third-party links</h2>
<p>
	This website links to third-party services, including a scheduling provider and external
	publications. Those services have their own privacy policies, which govern any information you
	provide to them. {site.name} is not responsible for the content or privacy practices of any third-party
	site.
</p>

<h2>Children's privacy</h2>
<p>
	This website is not directed to children under 13, and does not knowingly collect information from
	them.
</p>

<h2>Updates to this policy</h2>
<p>
	This policy may be updated from time to time. Changes take effect when posted, with a revised
	“last updated” date.
</p>

<h2>Contact us</h2>
<p>If you have questions about this policy, get in touch.</p>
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

	.callout {
		padding: var(--space-m);
		background: var(--bg-sunken);
		border-left: 3px solid var(--seafoam);
		border-radius: var(--radius-m);
		margin-bottom: var(--space-l);
	}

	.callout p {
		margin: 0;
	}
</style>
