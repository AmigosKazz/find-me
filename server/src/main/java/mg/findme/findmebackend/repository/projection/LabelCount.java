package mg.findme.findmebackend.repository.projection;

/** A named bucket with a count, for distributions (geo, device, browser, referrer). */
public interface LabelCount {
    String getLabel();

    long getCount();
}
