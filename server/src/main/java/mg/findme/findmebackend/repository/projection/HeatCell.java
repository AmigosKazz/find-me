package mg.findme.findmebackend.repository.projection;

/** Activity count for a (day-of-week, hour-of-day) cell. */
public interface HeatCell {
    int getDow();

    int getHour();

    long getCount();
}
