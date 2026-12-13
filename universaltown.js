function smlcPartnerCardMarkup(partner, pinned) {
    const imgUrl = normalizeImageUrl(resolvePartnerImage(partner.imageUrl || partner.image1));
    const name = partner.name || 'Local Community Partner';
    const website = smlcRealUrl(partner.website);
    const dirHref = website ? '' : smlcDirectoryHrefFor(name);
    const rawUrl = website || dirHref;
    const link = website ? attachUtmParameters(website) : dirHref;
    const linkTargetAttr = resolveLinkTarget(rawUrl);
    const altText = partner.alt || name;
    const open = `fireLightbox('${escapeJsString(imgUrl)}', '${escapeJsString(name)}', 'COMMUNITY DIRECTORY', 'Local Sponsor', '${escapeJsString(link)}', '${escapeJsString(altText)}')`;

    // If media fails, remove the whole card and refit so another partner fills the slot
    const onFail = `this.closest('.community-partner-card')?.remove(); if (window.smlcRefitPartnerStrips) window.smlcRefitPartnerStrips();`;

    return `
        <div class="community-partner-card"${pinned ? ' data-pinned="1"' : ''} data-partner-name="${escapeJsString(name)}" style="transition: opacity 0.6s ease;">
            <div class="partner-logo-container">
                ${isVideoUrl(imgUrl)
                    ? `<video class="partner-logo-asset" src="${imgUrl.replace(/^\/\//, 'https://')}" aria-label="${escapeJsString(altText)}" autoplay muted loop playsinline webkit-playsinline preload="auto" onclick="${open}" style="cursor:pointer;" onerror="${onFail}"></video>`
                    : `<img class="partner-logo-asset" src="${imgUrl}" alt="${escapeJsString(altText)} logo" loading="lazy" onclick="${open}" style="cursor:pointer;" onerror="${onFail}">`}
            </div>
            <h3 class="partner-title">${name}</h3>
            ${website ? `<a class="directory-tile-link" href="${link}" target="${linkTargetAttr}" ${linkTargetAttr === '_blank' ? 'rel="noopener"' : ''} data-ga-label="partner_cta">Visit Partner &rarr;</a>`
              : dirHref ? `<a class="directory-tile-link" href="${link}" data-ga-label="partner_directory">See directory listing &rarr;</a>` : ''}
        </div>
    `;
}
