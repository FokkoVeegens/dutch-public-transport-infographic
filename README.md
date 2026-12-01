# Dutch public transport infographic

This project explores a privacy-conscious way to turn Dutch public transport
journey history into a clear visual summary. The idea is to let people see how
far they travel over time, including a monthly breakdown and comparisons across
transport types.

## The idea

A future browser-based version could let a user select their own journey export,
match train journeys to Dutch station and tariff-distance data, and visualize
the results in charts. Other journey types could be estimated from their
starting and ending locations where suitable data is available.

The goal is to make the analysis approachable without requiring users to run a
notebook or send their journey history to a service.

## Privacy

Journey history can reveal sensitive personal information. The intended design
is to process a selected export locally in the user's browser and not upload or
publish it. Personal exports and analysis outputs should not be committed to
this repository.

## Technical details

See [docs/technical-details.md](docs/technical-details.md) for running the
project locally and for reference data update details.

## License

This project is licensed under the [MIT License](LICENSE).
